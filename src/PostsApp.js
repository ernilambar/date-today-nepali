import { Component } from '@wordpress/element';
import { Spinno } from 'spinno';

class PostsApp extends Component {
	constructor( props ) {
		super( props );

		this.state = {
			postLists: [],
			loading: true,
		};
	}

	getDecodedString = ( str ) => {
		const txt = document.createElement( 'textarea' );
		txt.innerHTML = str;
		return txt.value;
	};

	componentDidMount() {
		this.setState( { loading: true } );

		fetch( DTN_POSTS.rest_url, {
			method: 'GET',
			credentials: 'same-origin',
			headers: {
				'X-WP-Nonce': DTN_POSTS.nonce,
			},
		} )
			.then( ( response ) => response.json() )
			.then( ( postLists ) => {
				this.setState( { postLists, loading: false } );
			} )
			.catch( () => {
				this.setState( { loading: false } );
			} );
	}

	render() {
		return (
			<>
				{ this.state.loading && <Spinno /> }
				{ this.state.postLists.length > 0 && (
					<ul>
						{ this.state.postLists.map( ( item ) => {
							return (
								<li key={ item.title }>
									<a
										href={ item.url }
										target="_blank"
										rel="noreferrer"
									>
										{ this.getDecodedString( item.title ) }
									</a>
								</li>
							);
						} ) }
					</ul>
				) }
			</>
		);
	}
}

export default PostsApp;
